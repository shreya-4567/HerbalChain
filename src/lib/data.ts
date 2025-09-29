import type { Batch, CollectionEvent, QualityTest, ProcessingStep } from '@/lib/types';

export const collections: CollectionEvent[] = [
  {
    id: 'COL-001',
    species: 'Ashwagandha (Withania somnifera)',
    quantity: 50, // in kg
    gpsCoords: '28.4595° N, 77.0266° E',
    photoUrl: 'https://picsum.photos/seed/herb1/400/300',
    collectorName: 'Ravi Kumar',
    timestamp: '2023-10-15T08:30:00Z',
  },
  {
    id: 'COL-002',
    species: 'Brahmi (Bacopa monnieri)',
    quantity: 35, // in kg
    gpsCoords: '12.9716° N, 77.5946° E',
    photoUrl: 'https://picsum.photos/seed/herb2/400/300',
    collectorName: 'Priya Sharma',
    timestamp: '2023-10-20T09:00:00Z',
  },
];

export const tests: QualityTest[] = [
  {
    id: 'QA-001',
    sampleId: 'COL-001',
    labName: 'AgriSafe Labs',
    moisture: 10.5,
    pesticide: 0.02, // ppm
    pesticidePassed: true,
    dnaCheckPassed: true,
    certificateUrl: 'https://picsum.photos/seed/cert1/400/550',
    timestamp: '2023-10-17T14:00:00Z',
  },
  {
    id: 'QA-002',
    sampleId: 'COL-002',
    labName: 'AgriSafe Labs',
    moisture: 11.2,
    pesticide: 0.08, // ppm
    pesticidePassed: false,
    dnaCheckPassed: true,
    certificateUrl: 'https://picsum.photos/seed/cert2/400/550',
    timestamp: '2023-10-22T15:30:00Z',
  },
];

export const processing: Record<string, ProcessingStep[]> = {
  'BATCH-001': [
    {
      id: 'PROC-001a',
      stepType: 'Drying',
      notes: 'Sun-dried for 72 hours under controlled conditions.',
      timestamp: '2023-10-18T10:00:00Z',
    },
    {
      id: 'PROC-001b',
      stepType: 'Grinding',
      notes: 'Cryogenic grinding to preserve volatile compounds. Mesh size: 80.',
      timestamp: '2023-10-21T11:00:00Z',
    },
    {
      id: 'PROC-001c',
      stepType: 'Storage',
      notes: 'Stored in airtight, light-proof containers at 20°C.',
      timestamp: '2023-10-21T16:00:00Z',
    },
  ],
  'BATCH-002': [
    {
      id: 'PROC-002a',
      stepType: 'Drying',
      notes: 'Shade-dried to maintain color and potency.',
      timestamp: '2023-10-23T09:00:00Z',
    },
  ],
};

export const batches: Batch[] = [
  {
    id: 'BATCH-001',
    species: 'Ashwagandha (Withania somnifera)',
    status: 'Consumer-Ready',
    collectionEvent: collections[0],
    qualityTest: tests[0],
    processingSteps: processing['BATCH-001'],
    qrCodeUrl: 'https://picsum.photos/seed/qr/200/200',
    sustainabilityCertificateUrl: 'https://example.com/sustainability.pdf',
    fairTradeCertificateUrl: 'https://example.com/fairtrade.pdf',
  },
  {
    id: 'BATCH-002',
    species: 'Brahmi (Bacopa monnieri)',
    status: 'Failed QA',
    collectionEvent: collections[1],
    qualityTest: tests[1],
    processingSteps: processing['BATCH-002'],
  },
];
