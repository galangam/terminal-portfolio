import { useContext, useEffect } from "react";
import {
  checkRedirect,
  getCurrentCmdArry,
  isArgInvalid,
} from "../../utils/funcs";
import {
  ProjectContainer,
  ProjectDesc,
  ProjectsIntro,
  ProjectTitle,
} from "../styles/Projects.styled";
import { termContext } from "../Terminal";
import Usage from "../Usage";
const Projects: React.FC = () => {
  const { arg, history, rerender } = useContext(termContext);
  /* ===== get current command ===== */
  const currentCommand = getCurrentCmdArry(history);
  /* ===== check current command is redirect ===== */
  useEffect(() => {
    if (checkRedirect(rerender, currentCommand, "projects")) {
      projects.forEach(({ id, url }) => {
        id === parseInt(arg[1]) && window.open(url, "_blank");
      });
    }
  }, [arg, rerender, currentCommand]);
  /* ===== check arg is valid ===== */
  const checkArg = () =>
    isArgInvalid(arg, "go", ["1", "2"]) ? (
      <Usage cmd="projects" />
    ) : null;
  return arg.length > 0 || arg.length > 2 ? (
    checkArg()
  ) : (
    <div data-testid="projects">
      <ProjectsIntro>
        Still learning, but here's what I've been building so far. <br />
        Check them out!
      </ProjectsIntro>
      {projects.map(({ id, title, desc }) => (
        <ProjectContainer key={id}>
          <ProjectTitle>{`${id}. ${title}`}</ProjectTitle>
          <ProjectDesc>{desc}</ProjectDesc>
        </ProjectContainer>
      ))}
      <Usage cmd="projects" marginY />
    </div>
  );
};
const projects = [
  {
    id: 1,
    title: "Laravel Cloud DevOps Deployment",
    desc: "A full-stack Laravel app containerized with Docker and deployed to an Ubuntu VPS through a GitHub Actions CI/CD pipeline, with uptime monitored via UptimeRobot.",
    url: "https://github.com/galangam/laravel-cloud-devops",
  },
  {
    id: 2,
    title: "IoT MQTT Room Monitoring",
    desc: "A simulated IoT room monitoring system built with Python, using the MQTT publish-subscribe protocol and HiveMQ as the cloud broker.",
    url: "https://github.com/galangam/mini-project-iot-mqtt",
  },
];
export default Projects;