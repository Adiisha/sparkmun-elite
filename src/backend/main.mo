import Time "mo:core/Time";
import Array "mo:core/Array";
import List "mo:core/List";
import Int "mo:core/Int";
import Text "mo:core/Text";

actor {
  type Event = {
    id : Nat;
    title : Text;
    description : Text;
    eventType : Text;
    category : Text;
    date : Text;
    location : Text;
    imageUrl : ?Text;
  };

  type Submission = {
    id : Nat;
    name : Text;
    email : Text;
    role : Text;
    interest : Text;
    message : Text;
    timestamp : Int;
  };

  var nextEventId = 1;
  var nextSubmissionId = 1;

  let events = List.fromArray<Event>([
    { id = 1; title = "Startup Essentials Bootcamp"; description = "Intensive offline workshop covering startup fundamentals."; eventType = "offline"; category = "Workshop"; date = "2024-07-01"; location = "Innovation Hub"; imageUrl = null },
    { id = 2; title = "Tech Innovators Meetup"; description = "Networking event for tech enthusiasts and startup founders."; eventType = "offline"; category = "Meetup"; date = "2024-07-10"; location = "Tech Park"; imageUrl = null },
    { id = 3; title = "Marketing Strategies Workshop"; description = "Hands-on workshop on modern marketing techniques."; eventType = "offline"; category = "Workshop"; date = "2024-07-15"; location = "Business Center"; imageUrl = null },
    { id = 4; title = "Entrepreneurship Meet & Greet"; description = "Connect with fellow entrepreneurs and share ideas."; eventType = "offline"; category = "Meetup"; date = "2024-07-20"; location = "Community Hall"; imageUrl = null },
    { id = 5; title = "Digital Marketing Webinar"; description = "Online session on effective digital marketing strategies."; eventType = "online"; category = "Webinar"; date = "2024-07-25"; location = "Virtual"; imageUrl = null },
    { id = 6; title = "Startup Funding Bootcamp"; description = "Comprehensive online bootcamp on securing startup funding."; eventType = "online"; category = "Bootcamp"; date = "2024-07-30"; location = "Virtual"; imageUrl = null },
    { id = 7; title = "AI in Business Webinar"; description = "Explore the applications of AI in modern businesses."; eventType = "online"; category = "Webinar"; date = "2024-08-05"; location = "Virtual"; imageUrl = null },
    { id = 8; title = "Product Development Bootcamp"; description = "Intensive bootcamp on product development lifecycle."; eventType = "online"; category = "Bootcamp"; date = "2024-08-10"; location = "Virtual"; imageUrl = null },
  ]);
  nextEventId := 9;

  let submissions = List.empty<Submission>();

  public query ({ caller }) func getOfflineEvents() : async [Event] {
    events.toArray().filter(func(e) { e.eventType == "offline" });
  };

  public query ({ caller }) func getOnlineEvents() : async [Event] {
    events.toArray().filter(func(e) { e.eventType == "online" });
  };

  public query ({ caller }) func getAllEvents() : async [Event] {
    events.toArray();
  };

  public shared ({ caller }) func addEvent(newEvent : { title : Text; description : Text; eventType : Text; category : Text; date : Text; location : Text; imageUrl : ?Text }) : async Nat {
    let event : Event = {
      id = nextEventId;
      title = newEvent.title;
      description = newEvent.description;
      eventType = newEvent.eventType;
      category = newEvent.category;
      date = newEvent.date;
      location = newEvent.location;
      imageUrl = newEvent.imageUrl;
    };
    events.add(event);
    nextEventId += 1;
    event.id;
  };

  public shared ({ caller }) func submitJoinRequest(name : Text, email : Text, role : Text, interest : Text, message : Text) : async Nat {
    let submission : Submission = {
      id = nextSubmissionId;
      name;
      email;
      role;
      interest;
      message;
      timestamp = Time.now();
    };
    submissions.add(submission);
    nextSubmissionId += 1;
    submission.id;
  };

  public query ({ caller }) func getSubmissions() : async [Submission] {
    submissions.toArray();
  };
};
