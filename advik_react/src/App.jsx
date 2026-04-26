import Navbar from './components/Navbar'
import Card from './components/Card'

const App = () => {

  const jobs = [
  {
    id: 1,
    name: "Frontend Developer",
    company: "Amazon",
    img: "https://logo.clearbit.com/amazon.com",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$120/hr",
    location: "Mumbai, India",
    time: "5 days ago",
  },
  {
    id: 2,
    name: "React Developer",
    company: "Google",
    img: "https://logo.clearbit.com/google.com",
    type: "Part-Time",
    level: "Mid Level",
    salary: "$150/hr",
    location: "Bangalore, India",
    time: "2 days ago",
  },
  {
    id: 3,
    name: "Backend Engineer",
    company: "Microsoft",
    img: "https://logo.clearbit.com/microsoft.com",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$140/hr",
    location: "Hyderabad, India",
    time: "1 week ago",
  },
  {
    id: 4,
    name: "UI/UX Designer",
    company: "Adobe",
    img: "https://logo.clearbit.com/adobe.com",
    type: "Contract",
    level: "Junior Level",
    salary: "$90/hr",
    location: "Pune, India",
    time: "3 days ago",
  },
  {
    id: 5,
    name: "Data Analyst",
    company: "Netflix",
    img: "https://logo.clearbit.com/netflix.com",
    type: "Full-Time",
    level: "Mid Level",
    salary: "$130/hr",
    location: "Delhi, India",
    time: "4 days ago",
  },
  {
    id: 6,
    name: "DevOps Engineer",
    company: "Apple",
    img: "https://logo.clearbit.com/apple.com",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$160/hr",
    location: "Chennai, India",
    time: "6 days ago",
  },
  {
    id: 7,
    name: "Mobile App Developer",
    company: "Spotify",
    img: "https://logo.clearbit.com/spotify.com",
    type: "Part-Time",
    level: "Mid Level",
    salary: "$110/hr",
    location: "Remote",
    time: "2 days ago",
  },
  {
    id: 8,
    name: "AI Engineer",
    company: "OpenAI",
    img: "https://logo.clearbit.com/openai.com",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$200/hr",
    location: "USA (Remote)",
    time: "Today",
  },
  {
    id: 9,
    name: "Software Engineer",
    company: "LinkedIn",
    img: "https://logo.clearbit.com/linkedin.com",
    type: "Full-Time",
    level: "Mid Level",
    salary: "$125/hr",
    location: "Mumbai, India",
    time: "1 day ago",
  },
  {
    id: 10,
    name: "Cloud Engineer",
    company: "AWS",
    img: "https://logo.clearbit.com/aws.amazon.com",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$170/hr",
    location: "Hyderabad, India",
    time: "5 days ago",
  },
];
 
  return (
    <> 
      <div className ='parent'>

    {jobs.map( function (elem){
   return <Card key = {elem.id} name = {elem.name} img = {elem.img} company = {elem.company} type = {elem.type} level = {elem.level} salary = {elem.salary} location = {elem.location}/>

      })}
    
        <div className="card-container">

    
    
        
      </div>
      </div>
    </>
  )
}

export default App  