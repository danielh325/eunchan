import { useLocation, useNavigate } from "react-router-dom";

/** Keep the section anchor and scroll position when refining a list. */
export function useFilter<T extends string>(key: string, options: readonly T[], fallback: T) {
  const { search, hash } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const selected = options.find((option) => option === params.get(key)) ?? fallback;
  function select(option: T) {
    if (option === fallback) params.delete(key);
    else params.set(key, option);
    navigate({ search: params.toString(), hash }, { replace: true });
  }
  return [selected, select] as const;
}
