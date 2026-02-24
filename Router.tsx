import React, { createContext, useContext, useState, useEffect } from 'react';

// Context definition with default values
const RouterContext = createContext<{path: string; navigate: (path: string) => void}>({
  path: window.location.hash.slice(1) || '/',
  navigate: () => {}
});

const ParamsContext = createContext<Record<string, string>>({});

// Hook to access the current location
export function useLocation() {
  const context = useContext(RouterContext);
  return { pathname: context.path };
}

// Hook to access route parameters
export function useParams<T extends Record<string, string>>(): T {
  return useContext(ParamsContext) as unknown as T;
}

// Hook to programmatically navigate
export function useNavigate() {
  const { navigate } = useContext(RouterContext);
  return navigate;
}

// Helper to get clean path from hash
const getHashPath = () => {
  return window.location.hash.slice(1) || '/';
};

// Router Provider Component
export function HashRouter({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState(getHashPath());

  useEffect(() => {
    const handler = () => {
      setPath(getHashPath());
    };
    // Update on hash change
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const navigate = (newPath: string) => {
    window.location.hash = newPath;
  };

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

// Link Component with explicit click handling
export function Link({ to, children, className, ...props }: any) {
  const { navigate } = useContext(RouterContext);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={`#${to}`} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
}

// Routes Component to handle matching
export function Routes({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  let match: { element: React.ReactNode; params: Record<string, string> } | null = null;
  
  React.Children.forEach(children, (child) => {
    if (match) return;
    if (!React.isValidElement(child)) return;
    
    const { path: routePath, element } = child.props as any;
    if (!routePath) return;

    // Convert route path to regex
    const paramNames: string[] = [];
    const regexSource = routePath.replace(/:([^/]+)/g, (_: any, name: string) => {
      paramNames.push(name);
      return '([^/]+)';
    });
    
    const regex = new RegExp(`^${regexSource}$`);
    const result = pathname.match(regex);
    
    if (result) {
      const params: Record<string, string> = {};
      paramNames.forEach((name, index) => {
        params[name] = decodeURIComponent(result[index + 1]);
      });
      match = { element, params };
    }
  });

  if (match) {
    return (
      <ParamsContext.Provider value={match.params}>
        {match.element}
      </ParamsContext.Provider>
    );
  }
  return null;
}

// Route Placeholder Component
export function Route(props: { path: string; element: React.ReactNode }) {
  return null;
}