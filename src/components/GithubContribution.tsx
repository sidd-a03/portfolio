import { ActivityCalendar } from 'react-activity-calendar'
import axios from 'axios'

const GithubContribution = async () => {
  const response = await axios.get('https://github-contributions-api.jogruber.de/v4/sidd-a03');
  const contri = response.data.contributions;
  return (
    <ActivityCalendar
     data={contri}
     colorScheme="dark"
     theme={{
    dark: [
      '#161B22',
      '#3730A3',
      '#5A65CC',
      '#8A9AFF',
      '#DCE0FF',
    ],
    light: [
      '#161B22',
      '#3730A3',
      '#5A65CC',
      '#8A9AFF',
      '#DCE0FF', 
    ],
  }}
   />
  )
}

export default GithubContribution