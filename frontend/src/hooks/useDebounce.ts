import { useRef } from 'react';

export default function useDebounce(fn: (...args: any[]) => any, ms: number) {
	const timer = useRef<NodeJS.Timeout>(undefined);
	return (...args: any) => {
		clearTimeout(timer.current)
		timer.current = setTimeout(() => {
			// @ts-ignore
			fn.apply(this, args);
		}, ms)
	}
}