export interface ContentSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    experience: string;
    matrix: string;
    projects: string;
    skills: string;
    education: string;
    contact: string;
    cvButton: string;
    askAi: string;
  };
  hero: {
    greeting: string;
    name: string;
    role: string;
    company: string;
    location: string;
    headline: string;
    summary: string;
    ctaPrimary: string;
    ctaSecondary: string;
    downloadCv: string;
  };
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    details: {
      locationLabel: string;
      locationValue: string;
      statusLabel: string;
      statusValue: string;
      languagesLabel: string;
      languagesValue: string;
      interestsLabel: string;
      interestsValue: string;
    };
  };
  experience: {
    title: string;
    subtitle: string;
    present: string;
    roles: Array<{
      id: string;
      role: string;
      company: string;
      period: string;
      location: string;
      description?: string;
      points: string[];
      skills: string[];
    }>;
  };
  matrix: {
    title: string;
    subtitle: string;
    hint: string;
    viewAll: string;
    selectedSkill: string;
    selectedExperience: string;
  };
  projects: {
    title: string;
    subtitle: string;
    filters: {
      all: string;
      data: string;
      operations: string;
      academic: string;
    };
    modal: {
      overview: string;
      responsibilities: string;
      tools: string;
      outcomes: string;
      close: string;
      repoLink: string;
    };
    items: Array<{
      id: string;
      title: string;
      category: 'data' | 'operations' | 'academic';
      shortDescription: string;
      fullDescription: string;
      tools: string[];
      points: string[];
      repoUrl: string; // "TODO" if not available
    }>;
  };
  skills: {
    title: string;
    subtitle: string;
    categories: Array<{
      name: string;
      items: Array<{
        name: string;
        level: string;
        context: string;
      }>;
    }>;
  };
  education: {
    title: string;
    subtitle: string;
    items: Array<{
      degree: string;
      institution: string;
      status: string;
      details: string;
      period?: string;
    }>;
    volunteeringTitle: string;
    volunteering: Array<{
      organization: string;
      role: string;
      period: string;
      description: string;
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    emailAddress: string;
    copied: string;
    copyEmail: string;
    linkedInLabel: string;
    linkedInUrl: string;
    githubLabel: string;
    githubUrl: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      send: string;
      sending: string;
      success: string;
      error: string;
      errors: {
        nameRequired: string;
        emailInvalid: string;
        subjectRequired: string;
        messageRequired: string;
      };
    };
  };
  aiAssistant: {
    triggerButton: string;
    modalTitle: string;
    modalSubtitle: string;
    inputPlaceholder: string;
    sendButton: string;
    disclaimer: string;
    suggestedQuestions: string[];
    unknownFallback: string;
    offlineModeNotice: string;
  };
  footer: {
    rights: string;
    designedFor: string;
    backToTop: string;
  };
}
