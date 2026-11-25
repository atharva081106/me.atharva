'use client';

import React, { useState } from 'react';
import BookshelfEnvironment from './BookshelfEnvironment';
import PhysicalBookJournal from './PhysicalBookJournal';
import { ProjectVolume } from '@/data/projectsData';

export default function ProjectsSection() {
  const [hoveredBookId, setHoveredBookId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectVolume | null>(null);

  const handleSelectBook = (project: ProjectVolume) => {
    setSelectedProject(project);
  };

  const handleCloseBook = () => {
    setSelectedProject(null);
  };

  return (
    <>
      <section
        id="projects-section"
        className="projects-archive-section"
        aria-label="Projects Archive - The Hawkins Bookshelf"
      >
        <BookshelfEnvironment
          hoveredBookId={hoveredBookId}
          selectedProject={selectedProject}
          onHoverBook={setHoveredBookId}
          onSelectBook={handleSelectBook}
        />
      </section>

      {/* Physical 3D Hardcover Book Extraction & Page-Turning Experience */}
      <PhysicalBookJournal
        project={selectedProject}
        onClose={handleCloseBook}
      />
    </>
  );
}

