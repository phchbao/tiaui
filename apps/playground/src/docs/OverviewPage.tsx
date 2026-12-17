import { Card, Col, Row, Typography } from 'antd';
import { useUiText } from '../i18n';

/** Audience → number of steps; texts are `overview.<audience>.<n>`. */
const STEPS = { designers: 5, developers: 4 };

interface AudienceCardProps {
  audience: string;
  count: number;
}

/** One audience's numbered steps. */
function AudienceCard({ audience, count }: AudienceCardProps) {
  const t = useUiText();
  return (
    <Card title={t(`overview.${audience}`)} style={{ height: '100%' }}>
      <ol className="pg-steps">
        {Array.from({ length: count }, (_, i) => (
          <li key={i}>{t(`overview.${audience}.${i + 1}`)}</li>
        ))}
      </ol>
    </Card>
  );
}

/** Landing page: what the playground is and how each audience uses it. */
export function OverviewPage() {
  const t = useUiText();
  return (
    <article className="pg-doc">
      <Typography.Title level={2}>{t('app.title')}</Typography.Title>
      <Typography.Paragraph type="secondary" className="pg-doc__summary">
        {t('overview.summary')}
      </Typography.Paragraph>
      <Row gutter={[16, 16]}>
        {Object.entries(STEPS).map(([audience, count]) => (
          <Col xs={24} lg={12} key={audience}>
            <AudienceCard audience={audience} count={count} />
          </Col>
        ))}
      </Row>
    </article>
  );
}
