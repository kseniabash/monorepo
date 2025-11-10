import React, { useEffect, useState } from 'react'
import useDebounce from '../../hooks/useDebounce';
import {getAllRecipesByQuery} from 'backend-api'

type TProps = {
	query: string;
}

export default function LongItemsList({query}: TProps) {
	const [recipes, setRecipes] = useState([]);

	async function getRecipesData(query: string) {
		try {
			const res = await getAllRecipesByQuery(query)
			if (!!res.data.recipes.length) {
				setRecipes(recipes)
			}
		} catch (e) {
			console.log(e)
		}
	}

	const debouncedRecipesData = useDebounce(getRecipesData, 500)

	useEffect(() => {
		debouncedRecipesData(query)
	}, [query])

	return (
		<div>
			sdfsdf
		</div>
	)
}
