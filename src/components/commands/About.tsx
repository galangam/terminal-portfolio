import {
  AboutWrapper,
  HighlightAlt,
  HighlightSpan,
} from "../styles/About.styled";
const About: React.FC = () => {
  return (
    <AboutWrapper data-testid="about">
      <p>
        Hi, my name is <HighlightSpan>Galang</HighlightSpan>!
      </p>
      <p>
        I'm currently doing an internship (PKL), gaining hands-on experience{" "}
        <br />
        with <HighlightAlt>AWS</HighlightAlt>,{" "}
        <HighlightAlt>Docker</HighlightAlt>, and{" "}
        <HighlightAlt>CI/CD</HighlightAlt> — still learning, but always
        curious and eager to grow.
      </p>
    </AboutWrapper>
  );
};
export default About;