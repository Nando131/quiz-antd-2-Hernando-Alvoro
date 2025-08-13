import './globals.css';
import { ConfigProvider } from 'antd';

export const metadata = {
  title: 'Emergency Contacts',
  description: 'Practical Ant Design Task',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider theme={{ token: { colorPrimary: '#1677ff' } }}>
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
}
