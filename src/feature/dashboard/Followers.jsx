import FollowerItem from "./FollowerItem";
import data from "../../data/data.json";

function Followers() {
  return (
    <section className="py-8">
      <h2 className="sr-only">Social Media Followers</h2>

      <ul className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5 md:gap-8">
        {data.followers.map((follower) => (
          <FollowerItem key={follower.id} follower={follower} />
        ))}
      </ul>
    </section>
  );
}

export default Followers;
