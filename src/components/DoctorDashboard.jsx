const DoctorDashboard=()=>{

const doctor=JSON.parse(localStorage.getItem("loggedUser"))

const appointments=JSON.parse(localStorage.getItem("appointments")) || []

const doctorAppointments=appointments.filter(
(app)=>app.doctorType===doctor.specialization
)

return(

<div style={{padding:"40px"}}>

<h2>Doctor Dashboard</h2>

{doctorAppointments.map((app,index)=>(
<div key={index} style={card}>

<p><b>Patient:</b> {app.patient}</p>
<p><b>City:</b> {app.city}</p>
<p><b>Concern:</b> {app.concern}</p>

</div>
))}

</div>

)

}

const card={
background:"#f8fafc",
padding:"20px",
borderRadius:"10px",
marginBottom:"15px",
boxShadow:"0 5px 10px rgba(0,0,0,0.05)"
}

export default DoctorDashboard