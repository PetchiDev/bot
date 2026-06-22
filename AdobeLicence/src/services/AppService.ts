export interface ISPUserListItem {
  Id: number;
  UserName: string;
  UserEmail: string;
  CompanyName: string;
  Password: string;
}

const STORAGE_KEY = 'AdobeLicenseAdvisorUsers_mock';
const LIST_NAME = 'AdobeLicenseAdvisorUsers';

export class AppService {
  /** Detects if the app is running in local development mode */
  private isLocal(): boolean {
    if (typeof window === 'undefined') return true;
    const hostname = window.location.hostname;
    return hostname === 'localhost' || hostname === '127.0.0.1';
  }

  /** Resolves the SharePoint Site Collection Absolute URL dynamically */
  private getSiteUrl(): string {
    if (typeof window !== 'undefined' && (window as any)._spPageContextInfo) {
      return (window as any)._spPageContextInfo.webAbsoluteUrl;
    }
    // Parse site URL from path if running inside SharePoint (e.g. /sites/sitename/...)
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname;
      const sitesIndex = pathname.toLowerCase().indexOf('/sites/');
      if (sitesIndex !== -1) {
        const afterSites = pathname.substring(sitesIndex + 7);
        const nextSlash = afterSites.indexOf('/');
        const siteName = nextSlash !== -1 ? afterSites.substring(0, nextSlash) : afterSites;
        return `${window.location.origin}/sites/${siteName}`;
      }
      return window.location.origin;
    }
    return '';
  }

  private getMockUsers(): ISPUserListItem[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveMockUsers(users: ISPUserListItem[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }

  /** Escapes single quotes for OData query filtering */
  private escapeOData(value: string): string {
    return value.replace(/'/g, "''");
  }

  /** Fetches Request Digest token from SharePoint for POST requests */
  private async getRequestDigest(siteUrl: string): Promise<string> {
    const digestEl = document.getElementById('__REQUESTDIGEST') as HTMLInputElement;
    if (digestEl && digestEl.value) {
      return digestEl.value;
    }

    const response = await fetch(`${siteUrl}/_api/contextinfo`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json;odata=nometadata',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to retrieve Request Digest token from SharePoint.');
    }

    const data = await response.json();
    return data.FormDigestValue;
  }

  /** Looks up a user row by email. Returns null if not found. */
  public async getUserByEmail(email: string): Promise<ISPUserListItem | null> {
    if (this.isLocal()) {
      // Simulate slight latency to feel realistic in local dev
      await new Promise((resolve) => setTimeout(resolve, 300));
      const users = this.getMockUsers();
      const found = users.find(u => u.UserEmail.toLowerCase() === email.toLowerCase());
      return found || null;
    }

    const siteUrl = this.getSiteUrl();
    const filter = `UserEmail eq '${this.escapeOData(email)}'`;
    const url = `${siteUrl}/_api/web/lists/getbytitle('${LIST_NAME}')/items?$select=Id,UserName,UserEmail,CompanyName,Password&$filter=${encodeURIComponent(filter)}&$top=1`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json;odata=nometadata',
      },
    });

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
   * If it's genuinely new, create the user item.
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

    if (this.isLocal()) {
      const users = this.getMockUsers();
      const newUser: ISPUserListItem = {
        Id: users.length + 1,
        UserName: name,
        UserEmail: email,
        CompanyName: company,
        Password: password,
      };

      users.push(newUser);
      this.saveMockUsers(users);
      return newUser;
    }

    const siteUrl = this.getSiteUrl();
    const digest = await this.getRequestDigest(siteUrl);

    const body = JSON.stringify({
      UserName: name,
      UserEmail: email,
      CompanyName: company,
      Password: password,
    });

    const response = await fetch(`${siteUrl}/_api/web/lists/getbytitle('${LIST_NAME}')/items`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json;odata=nometadata',
        'Content-Type': 'application/json;odata=nometadata',
        'X-RequestDigest': digest,
      },
      body,
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Failed to create user (${response.status}): ${errText}`);
    }

    return (await response.json()) as ISPUserListItem;
  }
}
