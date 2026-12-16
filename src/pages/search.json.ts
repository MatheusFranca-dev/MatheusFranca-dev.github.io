import { getCollection } from 'astro:content';
import { getVisibleArticles } from '../data/articles';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const projects = await getCollection('projects');
  const articles = await getVisibleArticles();

  const projectItems = projects.map((p) => ({
    title: p.data.title,
    description: p.data.featured_description || p.data.description || '',
    tags: p.data.featured_tags || p.data.tags || [],
    category: 'Project',
    url: `/posts/${p.slug}/`,
    date: p.data.date
  }));

  const articleItems = articles.map((a) => ({
    title: a.data.title,
    description: a.data.description || '',
    tags: a.data.tags || [],
    category: 'Article',
    url: `/articles/${a.slug}/`,
    date: a.data.date
  }));

  const staticPages = [
    {
      title: 'Curriculum Vitae',
      description: 'Read or download Matheus França’s CV in English.',
      tags: ['CV', 'Resume', 'PDF'],
      category: 'Page',
      url: '/cv/'
    },
    {
      title: 'About Matheus França',
      description: 'Robotics, research and professional background.',
      tags: ['About', 'Profile'],
      category: 'Page',
      url: '/about/'
    },
    {
      title: 'Professional Experience',
      description: 'Career timeline across SteerAI (Abu Dhabi) and SENAI CIMATEC in autonomous systems and decision-making.',
      tags: ['SteerAI', 'SENAI CIMATEC', 'Career', 'Experience'],
      category: 'Page',
      url: '/professional/'
    },
    {
      title: 'Publications & Research',
      description: 'Peer-reviewed academic research on multi-robot coordination, SUBOT, ADAM, and sensor calibration.',
      tags: ['Papers', 'MSc Thesis', 'IEEE', 'Research'],
      category: 'Page',
      url: '/publications/'
    },
    {
      title: 'Education & Credentials',
      description: 'Academic background: MSc in Mechatronics (UFBA) and Bachelor in Control & Automation Engineering.',
      tags: ['UFBA', 'MSc', 'Degree', 'Certificates'],
      category: 'Page',
      url: '/education/'
    },
    {
      title: 'Robotics Projects Archive',
      description: 'Complete 18-project portfolio archive of autonomous mobile robots, behavior trees, and vision systems.',
      tags: ['Projects', 'Archive', 'Portfolio', 'Robotics'],
      category: 'Page',
      url: '/projects/'
    },
    {
      title: 'Articles & Engineering Notes Archive',
      description: 'Technical deep-dives into mathematical modeling, robotics control, and system architecture.',
      tags: ['Articles', 'Bbot', 'Control', 'Math'],
      category: 'Page',
      url: '/articles/'
    }
  ];

  const searchData = [...projectItems, ...articleItems, ...staticPages];

  return new Response(JSON.stringify(searchData), {
    status: 200,
    headers: {
      'Content-Type': 'application/json'
    }
  });
}
