import { Layout, Menu, Avatar, Dropdown } from 'antd';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  HomeOutlined,
  UserOutlined,
  HistoryOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/utils/constants';

const { Header, Content, Footer } = Layout;

export function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  const menuItems = [
    {
      key: ROUTES.DASHBOARD,
      icon: <HomeOutlined />,
      label: <Link to={ROUTES.DASHBOARD}>首页</Link>,
    },
    {
      key: ROUTES.HISTORY,
      icon: <HistoryOutlined />,
      label: <Link to={ROUTES.HISTORY}>历史记录</Link>,
    },
  ];

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: <Link to={ROUTES.PROFILE}>个人资料</Link>,
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout,
    },
  ];

  return (
    <Layout className="min-h-screen">
      <Header className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="text-white text-xl font-bold mr-8">算命大师</div>
          <Menu
            theme="dark"
            mode="horizontal"
            selectedKeys={[location.pathname]}
            items={menuItems}
            className="flex-1"
          />
        </div>
        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
          <div className="flex items-center cursor-pointer">
            <Avatar icon={<UserOutlined />} src={user?.avatarUrl} />
            <span className="text-white ml-2">{user?.username}</span>
          </div>
        </Dropdown>
      </Header>
      <Content className="p-6">
        <div className="bg-white p-6 rounded-lg min-h-[calc(100vh-200px)]">
          <Outlet />
        </div>
      </Content>
      <Footer className="text-center">
        Fortune Teller ©{new Date().getFullYear()} Created with love
      </Footer>
    </Layout>
  );
}
