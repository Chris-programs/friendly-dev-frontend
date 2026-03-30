import { useState } from 'react';

import type { Route } from './+types/index';
import type { Project, StrapiProject, StrapiResponse } from '~/types';
import ProjectCard from '~/components/ProjectCard';
import Pagination from '~/components/Pagination';

import { AnimatePresence, motion } from 'framer-motion';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'The Friendly Dev | Projects' },
    { name: 'description', content: 'My website project portfolio' },
  ];
}

// using server loader to fetch data from json server
export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[] }> {
  const res = await fetch(
    // For fetching data from Strapi - update API endpoint which includes images
    `${import.meta.env.VITE_API_URL}/projects?populate=*`,
  );

  // For fetching data from Strapi - rename variable to json replace data
  const json: StrapiResponse<StrapiProject> = await res.json();

  // For fetching data from Strapi - assign projects to wrap the data from Strapi's api
  const projects = json.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    image: item.image?.url ? `${item.image.url}` : `/images/no-image.png`,
    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
  }));

  // For fetching data from Strapi - return { projects } i/o { projects: data }
  return { projects: projects };
}

const ProjectsPage = ({ loaderData }: Route.ComponentProps) => {
  // set state for filtering the project cards by the project's category and its state by default as 'All'
  const [selectedCategory, setSelectedCategory] = useState('All');

  // destructure the data
  const { projects } = loaderData as { projects: Project[] };
  console.log(projects);

  // Get the "unique" categories using Set() for filtering the project cards
  const categories = [
    'All',
    ...new Set(projects.map((project) => project.category)),
  ];
  console.log(categories);

  // Filtering project cards based on the project's category
  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  // set states for pagination
  const [currentPage, setCurrentPage] = useState(1); // set default as page 1
  const projectsPerPage = 4; // set the number of project card showing on each page

  // Calculate total pages for pagination -> change projects.length to filteredProjects.length
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  // Get current pages projects for pagination -> change projects.slice() to filteredProjects.slice()
  const indexOfLast = currentPage * projectsPerPage;
  const indexOfFirst = indexOfLast - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirst, indexOfLast); // projects array get from the index of first to the index of last

  return (
    <>
      <h2 className='text-3xl text-white font-bold mb-8'>🚀 Projects</h2>

      {/* Buttons for filtering the project cards by project's category */}
      <div className='flex flex-wrap gap-2 mb-8'>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              setCurrentPage(1); // reset the page number to 1 when the category is clicked
            }}
            className={`px-3 py-1 rounded text-sm cursor-pointer ${selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'}`}
          >
            {category}
          </button>
        ))}
      </div>

      <AnimatePresence mode='wait'>
        {/* outer container wraps all project cards*/}
        <motion.div layout className='grid gap-6 sm:grid-cols-2'>
          {/* display all project cards */}
          {currentProjects.map((project) => (
            // inner container for each project card
            <motion.div key={project.id} layout>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </>
  );
};

export default ProjectsPage;
