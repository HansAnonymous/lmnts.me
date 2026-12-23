import type { Project } from '~/data/projects';
import ProjectHeader from './ProjectHeader';
import ProjectTableOfContents from './ProjectTableOfContents';
import ProjectDetails from './ProjectDetails';
import ProjectFeatures from './ProjectFeatures';
import ProjectChallenges from './ProjectChallenges';
import ProjectScreenshots from './ProjectScreenshots';
import ProjectNavigation from './ProjectNavigation';
import ProjectFooter from './ProjectFooter';

interface ProjectPageProps {
  project: Project;
  showTableOfContents?: boolean;
  showFeatures?: boolean;
  showChallenges?: boolean;
  showScreenshots?: boolean;
  showNavigation?: boolean;
  showFooter?: boolean;
}

export default function ProjectPage({ 
  project, 
  showTableOfContents = true,
  showFeatures = true, 
  showChallenges = true, 
  showScreenshots = true, 
  showNavigation = true, 
  showFooter = true 
}: ProjectPageProps) {
  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      <ProjectHeader project={project} />
      
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          {showTableOfContents && <ProjectTableOfContents project={project} />}
          <ProjectDetails project={project} />
          
          {showFeatures && <ProjectFeatures project={project} />}
          {showChallenges && <ProjectChallenges project={project} />}
          {showScreenshots && project.screenshots.length > 0 && <ProjectScreenshots project={project} />}
          {showNavigation && <ProjectNavigation project={project} />}
          {showFooter && <ProjectFooter project={project} />}
        </div>
      </div>
    </div>
  );
} 