import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { WebPartContext } from '@microsoft/sp-webpart-base';

const LIST_NAME = 'AdobeLicenseAdvisorUsers';

export interface ISPUserListItem {
  Id: number;
  UserName: string;
  UserEmail: string;
  CompanyName: string;
  Password: string;
}

export class AppService {
  private context: WebPartContext;

  constructor(context: WebPartContext) {
    this.context = context;
  }

  private get siteUrl(): string {
    return this.context.pageContext.web.absoluteUrl;
  }

  private get listItemsEndpoint(): string {
    return `${this.siteUrl}/_api/web/lists/getbytitle('${LIST_NAME}')/items`;
  }

  /** Escapes single quotes for OData filter strings */
  private escapeOData(value: string): string {
    return value.replace(/'/g, "''");
  }

  /** Looks up a user row by email. Returns null if not found. */
  public async getUserByEmail(email: string): Promise<ISPUserListItem | null> {
    const filter = `UserEmail eq '${this.escapeOData(email)}'`;
    const url =
      `${this.listItemsEndpoint}?$select=Id,UserName,UserEmail,CompanyName,Password` +
      `&$filter=${encodeURIComponent(filter)}&$top=1`;

    const response: SPHttpClientResponse = await this.context.spHttpClient.get(
      url,
      SPHttpClient.configurations.v1
    );

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Lookup failed (${response.status}): ${errText}`);
    }

    const data = await response.json();
    if (data?.value?.length > 0) {
      return data.value[0] as ISPUserListItem;
    }
    return null;
  }

  /** Login: email must exist and password must match. */
  public async login(email: string, password: string): Promise<ISPUserListItem> {
    const existing = await this.getUserByEmail(email);

    if (!existing) {
      throw new Error('No account found with this email. Please register first.');
    }
    if (existing.Password !== password) {
      throw new Error('Incorrect password. Please try again.');
    }
    return existing;
  }

  /**
   * Register: if the email already exists, treat it as a login attempt
   * (matching your "same email/password = login" requirement).
   * If it's genuinely new, create the SharePoint list item.
   */
  public async register(
    name: string,
    email: string,
    company: string,
    password: string
  ): Promise<ISPUserListItem> {
    const existing = await this.getUserByEmail(email);

    if (existing) {
      if (existing.Password === password) {
        return existing; // same creds -> log them in
      }
      throw new Error('An account with this email already exists with a different password.');
    }

    const body = JSON.stringify({
      UserName: name,
      UserEmail: email,
      CompanyName: company,
      Password: password,
    });

    const response: SPHttpClientResponse = await this.context.spHttpClient.post(
      this.listItemsEndpoint,
      SPHttpClient.configurations.v1,
      {
        headers: {
          Accept: 'application/json;odata=nometadata',
          'Content-type': 'application/json;odata=nometadata',
          'odata-version': '',
        },
        body,
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Failed to create user (${response.status}): ${errText}`);
    }

    return (await response.json()) as ISPUserListItem;
  }
}