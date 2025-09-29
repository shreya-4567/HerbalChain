export type CollectionEvent = {
  id: string;
  species: string;
  quantity: number;
  gpsCoords: string;
  photoUrl: string;
  collectorName: string;
  timestamp: string;
};

export type QualityTest = {
  id: string;
  sampleId: string;
  labName: string;
  moisture: number;
  pesticide: number; // in ppm
  pesticidePassed: boolean;
  dnaCheckPassed: boolean;
  certificateUrl: string;
  timestamp: string;
};

export type ProcessingStep = {
  id: string;
  stepType: 'Drying' | 'Grinding' | 'Storage';
  notes: string;
  timestamp: string;
};

export type Batch = {
  id: string;
  species: string;
  status: 'In-Process' | 'Failed QA' | 'Consumer-Ready';
  collectionEvent: CollectionEvent;
  qualityTest: QualityTest;
  processingSteps: ProcessingStep[];
  qrCodeUrl?: string;
  sustainabilityCertificateUrl?: string;
  fairTradeCertificateUrl?: string;
};
