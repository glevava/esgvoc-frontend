export type AppConfig = {
  projects: {
    [projectId: string]: {
      color: string;
      label: string;
    };
  };
};
