import myPic from "../assets/mypic.jpeg";

export default function Contact() {
  return (
    <div className="page-center">
      <div className="contact-card">
        <img
          src={myPic}
          alt="My pic"
          width="350"
          height="350"
          className="contact-pic"
        />
        <div>
          <h1>Contact details</h1>
          <p><b>Name:</b> Shaik Naseera Faiza</p>
          <p><b>ID:</b> 2500032104</p>          
          <p><b>Email:</b> nsfaiza9@gmail.com</p>
          <p><b>Phone:</b> 8328124017</p>
        </div>
      </div>
    </div>
  );
}
