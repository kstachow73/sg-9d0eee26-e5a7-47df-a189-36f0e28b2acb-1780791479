
export interface ContentPersonalizerProps {
  title?: string;
  description?: string;
  maxItems?: number;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
  tags: string[];
}

export interface Question {
  id: string;
  text: string;
  options: {
    id: string;
    text: string;
    tags: string[];
  }[];
}
