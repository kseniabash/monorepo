import axios from 'axios'

const baseURL = process.env.API_URL || "https://dummyjson.com";

const recipesAxiosInstance = axios.create({
	baseURL: baseURL,
})

export function getAllRecipesByQuery(query: string) {
	return recipesAxiosInstance.get('/recipes/search', {
		params: {
			limit: 10000,
			q: query,
		}
	})
}