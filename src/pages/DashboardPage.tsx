import { Card, Row, Col, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { FORTUNE_CATEGORIES, ROUTES } from '@/utils/constants';
import { getTimeOfDay } from '@/utils/date';
import { useAuth } from '@/hooks/useAuth';

export function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const fortuneCards = FORTUNE_CATEGORIES.map((category) => ({
    ...category,
    route: `/fortune/${category.key}`,
  }));

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          {getTimeOfDay()}好，{user?.username}
        </h1>
        <p className="text-gray-500 mt-2">欢迎来到算命大师，探索您的命运</p>
      </div>

      <Row gutter={[16, 16]}>
        {fortuneCards.map((card) => (
          <Col xs={24} sm={12} md={8} lg={6} key={card.key}>
            <Card
              hoverable
              className="text-center h-full"
              onClick={() => navigate(card.route)}
            >
              <div className="text-5xl mb-4">{card.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{card.label}</h3>
              <Button type="primary" className="mt-4">
                开始测算
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="mt-8">
        <Card>
          <h2 className="text-xl font-bold mb-4">今日运势概览</h2>
          <p className="text-gray-600">
            今日整体运势良好，适合进行重要决策。财运方面有意外收获的可能，
            事业上会有新的机遇出现，感情生活稳定和谐。
          </p>
        </Card>
      </div>
    </div>
  );
}
