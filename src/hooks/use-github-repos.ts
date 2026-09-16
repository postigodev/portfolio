import { useQuery } from "@tanstack/react-query";
import { fallbackRepos } from "@/content/open-source";

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  topics: string[];
  fork: boolean;

  // Presentation-layer overrides
  displayDescription?: string;
  displayTopics?: string[];
  displayOrder?: number;
  hidden?: boolean;
}

// Keep public copy within the reviewed career evidence instead of importing arbitrary repo descriptions.
export const useGitHubRepos = () =>
  useQuery({
    queryKey: ["career-open-source"],
    queryFn: async (): Promise<GitHubRepo[]> => fallbackRepos,
    initialData: fallbackRepos,
    staleTime: Infinity,
  });
