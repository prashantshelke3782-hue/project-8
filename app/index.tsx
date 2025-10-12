import { Redirect } from 'expo-router';

export default function Index() {
  // Use declarative navigation to avoid navigating before Root Layout mounts
  return <Redirect href="/welcome" />;
}