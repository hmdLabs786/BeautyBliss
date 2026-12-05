import React from 'react';
import { useParams } from 'react-router-dom';
import { PageWrapper } from '../../components/layout/PageWrapper';

export const ServiceDetail: React.FC = () => {
  const { slug } = useParams();
  return (
    <PageWrapper>
      <h1 className="font-editorial text-4xl font-semibold text-text-primary">Service Detail</h1>
      <p className="mt-2 text-text-muted">Viewing ritual: {slug}</p>
    </PageWrapper>
  );
};
