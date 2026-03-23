import { adminApi } from '@/lib/admin-api/client';
import { SiteContentEditor } from './editor';

interface SiteSetting {
  id: number;
  key: string;
  value: unknown;
}

interface NavigationMenu {
  id: number;
  key: string;
  label: string;
  items: unknown;
}

export default async function SiteContentPage() {
  const [settingsRes, navigationRes] = await Promise.all([
    adminApi.get<SiteSetting[]>('/site-settings/'),
    adminApi.get<NavigationMenu[]>('/navigation/'),
  ]);

  const settings = settingsRes.ok && Array.isArray(settingsRes.data) ? settingsRes.data : [];
  const navigation = navigationRes.ok && Array.isArray(navigationRes.data) ? navigationRes.data : [];

  return (
    <SiteContentEditor settings={settings} navigation={navigation} />
  );
}
