import { Launch, Rocket } from '../types/launch'

const API_BASE = 'https://api.spacexdata.com/v4'

export const spacexApi = {
  async getLaunches(): Promise<Launch[]> {
    const response = await fetch(`${API_BASE}/launches`)
    if (!response.ok) throw new Error('Failed to fetch launches')
    return response.json()
  },

  async getRocket(rocketId: string): Promise<Rocket> {
    const response = await fetch(`${API_BASE}/rockets/${rocketId}`)
    if (!response.ok) throw new Error('Failed to fetch rocket')
    return response.json()
  },

  async getLaunch(launchId: string): Promise<Launch> {
    const response = await fetch(`${API_BASE}/launches/${launchId}`)
    if (!response.ok) throw new Error('Failed to fetch launch')
    return response.json()
  }
}