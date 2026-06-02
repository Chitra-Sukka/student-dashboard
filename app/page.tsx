
import { supabase } from "../lib/supabase";

import Sidebar from "./components/Sidebar";
import HeroTile from "./components/HeroTile";
import ActivityTile from "./components/ActivityTile";
import CourseCard from "./components/CourseCard";
import StaggerWrapper from "./components/StaggerWrapper";

export default async function Home() {
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    return (
      <main className="p-10">
        Failed to load courses
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr]">
        <Sidebar />

        <section className="p-6">
          <div className="grid gap-6">
            <StaggerWrapper>
    <HeroTile />
  </StaggerWrapper>

            <section className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {courses?.map((course) => (
  <StaggerWrapper key={course.id}>
    <CourseCard course={course} />
  </StaggerWrapper>
))}
            </section>

            <StaggerWrapper>
  <ActivityTile />
</StaggerWrapper>
          </div>
        </section>
      </div>
    </main>
  );
}