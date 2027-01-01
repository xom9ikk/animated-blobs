import { useHistory, useLocation } from 'react-router-dom';

export const useRouter = () => {
  const { push } = useHistory();
  const { pathname, search, hash } = useLocation();

  return { asPath: pathname + search + hash, push };
};
