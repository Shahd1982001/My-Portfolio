import { useEffect, useState } from "react";
import { Project } from "../data/projectsData";
import { getProjects, getCategories } from "../../lib/projectsService";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [p, c] = await Promise.all([getProjects(), getCategories()]);
      if (!alive) return;
      setProjects(p);
      setCategories(c);
      setLoading(false);
    })();
    return () => { alive = false; };
  }, []);

  return { projects, categories, loading };
}
