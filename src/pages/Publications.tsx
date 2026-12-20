import React, { useState, useEffect } from 'react';
import { dataService } from '../services/DataService';
import PublicationItem from '../components/PublicationItem';
import PageHeader from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';

const Publications: React.FC = () => {
  const [publications, setPublications] = useState<any[]>([]);

  useEffect(() => {
    const refresh = async () => {
      await dataService.init();
      setPublications(dataService.getPublications());
    };
    refresh();
  }, []);
  
  return (
    <main className="internal-content min-h-screen">
      <div className="cesis_content_container py-[15px]">
        <PageHeader 
          subtitle="Academic & Research" 
          title="Publications"
          description="Our lab contributes to the global architectural discourse through rigorous research and peer-reviewed journals."
        />
        {publications.length > 0 ? (
          <div className="grid grid-cols-1 gap-12">
            {publications.map(pub => <PublicationItem key={pub.id} pub={pub} />)}
          </div>
        ) : (
          <EmptyState message="Coming Soon..." subtitle="Journal articles in peer review" />
        )}
      </div>
    </main>
  );
};

export default Publications;
