import { useState, useEffect } from "react";
import { useMatches } from "react-router";

export interface HandleProps {
  pageTitle?: string;
}

// Get the current route's handle object
export const useCurrentHandle = () => {
  const matches = useMatches();
  const [handle, setHandle] = useState<HandleProps>({});

  useEffect(() => {
    const currentHandle = matches[matches.length - 1]?.handle as HandleProps;
    setHandle(currentHandle || {});
  }, [matches]);

  return handle;
};
