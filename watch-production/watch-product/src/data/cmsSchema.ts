import type { CmsPostTypeSchema } from '@/types/content';

export const cmsPostTypes: CmsPostTypeSchema[] = [
  {
    id: 'projects',
    title: 'Projects',
    postType: 'project',
    restEndpoint: '/wp-json/wp/v2/project',
    taxonomy: 'project_category',
    summary:
      'Primary portfolio post type powering Selected Projects, category filters, and dedicated project monograph templates.',
    sampleCountLabel: '6 sample entries',
    fields: [
      { name: 'Project Title', wpKey: 'post_title', type: 'Text', required: true, description: 'Headline displayed on portfolio grids and hero header.' },
      { name: 'Featured Image', wpKey: 'featured_media', type: 'Image', required: true, description: 'Primary still used across hero and editorial cards.' },
      { name: 'Video URL', wpKey: 'acf_video_url', type: 'URL', required: false, description: 'Vimeo, YouTube, or direct MP4 URL opened inside the modal viewer.' },
      { name: 'Category', wpKey: 'project_category', type: 'Taxonomy', required: true, description: 'Film & TV, Commercial, Documentary, Music, Branded Content, Campaigns.' },
      { name: 'Year & Runtime', wpKey: 'acf_year / acf_runtime', type: 'Text', required: true, description: 'Concise release year, runtime, and aspect ratio metadata.' },
      { name: 'Description & Intro', wpKey: 'acf_intro / post_content', type: 'Rich Text', required: true, description: 'Short introduction plus full editorial narrative paragraphs.' },
      { name: 'Gallery', wpKey: 'acf_gallery', type: 'Gallery Array', required: false, description: 'Varied aspect-ratio production stills supporting lightbox view.' },
      { name: 'Credits', wpKey: 'acf_credits', type: 'Repeater', required: false, description: 'Role/name rows with optional relationship link to a Person entry.' },
      { name: 'Related Projects', wpKey: 'acf_related_projects', type: 'Relationship', required: false, description: 'Manual selection of 2 follow-on productions.' },
    ],
  },
  {
    id: 'people',
    title: 'People',
    postType: 'person',
    restEndpoint: '/wp-json/wp/v2/person',
    taxonomy: 'person_role',
    summary:
      'Reusable talent and crew profile post type driving the homepage roster, People directory, and monograph pages.',
    sampleCountLabel: '6 sample entries',
    fields: [
      { name: 'Full Name', wpKey: 'post_title', type: 'Text', required: true, description: 'Displayed across portraits, credits, and profile monographs.' },
      { name: 'Portrait', wpKey: 'featured_media', type: 'Image (4:5)', required: true, description: 'Vertical editorial portrait rendered consistently across dark and light bands.' },
      { name: 'Role', wpKey: 'person_role', type: 'Taxonomy', required: true, description: 'Director, Producer, Cinematographer, Editor & Post, Featured Talent.' },
      { name: 'Title & Location', wpKey: 'acf_title / acf_location', type: 'Text', required: false, description: 'Subtitle line and optional base city.' },
      { name: 'Biography', wpKey: 'post_content', type: 'Rich Text', required: true, description: 'Short teaser and full multi-paragraph biography.' },
      { name: 'Project Associations', wpKey: 'acf_projects', type: 'Relationship', required: false, description: 'Links bidirectionally with Projects to populate filmography lists.' },
    ],
  },
  {
    id: 'collaborators',
    title: 'Collaborators',
    postType: 'collaborator',
    restEndpoint: '/wp-json/wp/v2/collaborator',
    taxonomy: 'collaborator_type',
    summary:
      'Structured registry for partner studios, post houses, production allies, and featured collaborator marks.',
    sampleCountLabel: '6 sample entries',
    fields: [
      { name: 'Company / Person Name', wpKey: 'post_title', type: 'Text', required: true, description: 'Wordmark label displayed inside the partner band.' },
      { name: 'Logo or Portrait', wpKey: 'acf_logo', type: 'Image / SVG', required: false, description: 'Monochrome mark for balanced light-background display.' },
      { name: 'Discipline', wpKey: 'acf_discipline', type: 'Text', required: false, description: 'Short role note such as Camera & Optics or Color & Finishing.' },
      { name: 'Website URL', wpKey: 'acf_website_url', type: 'URL', required: false, description: 'External link opened safely in a new tab when approved.' },
      { name: 'Associated Project', wpKey: 'acf_project_ref', type: 'Relationship', required: false, description: 'Links directly back to the relevant Project detail page.' },
    ],
  },
  {
    id: 'site-content',
    title: 'Site Content',
    postType: 'acf_options',
    restEndpoint: '/wp-json/acf/v3/options/options',
    taxonomy: 'Global Options',
    summary:
      'Global editable fields powering homepage copy, hero imagery, About narrative, contact details, and social profiles.',
    sampleCountLabel: 'Global singleton',
    fields: [
      { name: 'Homepage Hero', wpKey: 'hero_headline / hero_image', type: 'Group', required: true, description: 'Eyebrow, 3-line display headline, supporting copy, and full-bleed background still.' },
      { name: 'Intro Statement', wpKey: 'intro_section', type: 'Group', required: true, description: 'Two-column brand statement headline, copy, and side still.' },
      { name: 'About Section', wpKey: 'about_section', type: 'Group', required: true, description: 'Studio narrative paragraphs and 4-step collaborative workflow.' },
      { name: 'Featured Projects', wpKey: 'featured_project_ids', type: 'Relationship', required: true, description: 'Controls which projects lead the asymmetric Selected Work composition.' },
      { name: 'Contact Details', wpKey: 'contact_email / response_note', type: 'Text', required: true, description: 'Inquiry email, location note, and form destination.' },
      { name: 'Social Links', wpKey: 'social_instagram / social_vimeo', type: 'URL', required: false, description: 'Footer social links without hardcoding in theme templates.' },
    ],
  },
];
