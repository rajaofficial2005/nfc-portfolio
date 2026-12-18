import { getPublicPortfolioUrl } from './share';

/**
 * Generates a standards-compliant vCard 3.0 (.vcf) file from portfolioData
 * and triggers an instant contact download on iOS, Android, and desktop.
 */
export function downloadVCard(data) {
  const { profile, contact } = data;
  const activeUrl = getPublicPortfolioUrl(profile.portfolioUrl);

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${profile.lastName};${profile.firstName};;;`,
    `FN:${profile.fullName}`,
    `ORG:${profile.organization}`,
    `TITLE:${profile.roleTitle}`,
    `TEL;TYPE=CELL,VOICE:${contact.phoneRaw}`,
    `EMAIL;TYPE=INTERNET,WORK:${contact.email}`,
    `URL:${contact.website || activeUrl}`,
    `ADR;TYPE=WORK:;;${contact.addressLabel};Tamil Nadu;;India`,
    `NOTE:${profile.headline} | ${profile.shortIntro}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${contact.linkedin}`,
    `X-SOCIALPROFILE;TYPE=github:${contact.github}`,
    'END:VCARD',
  ];

  const vcardContent = lines.join('\r\n');
  const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = `${profile.firstName}_${profile.lastName}.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
}
