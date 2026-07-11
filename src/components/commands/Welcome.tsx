import {
  Cmd,
  HeroContainer,
  Link,
  PreImg,
  PreName,
  PreNameMobile,
  PreWrapper,
  Seperator,
} from "../styles/Welcome.styled";
const Welcome: React.FC = () => {
  return (
    <HeroContainer data-testid="welcome">
      <div className="info-section">
        <PreName>
          {`
 ██████╗  █████╗ ██╗      █████╗ ███╗   ██╗ ██████╗
██╔════╝ ██╔══██╗██║     ██╔══██╗████╗  ██║██╔════╝
██║  ███╗███████║██║     ███████║██╔██╗ ██║██║  ███╗
██║   ██║██╔══██║██║     ██╔══██║██║╚██╗██║██║   ██║
╚██████╔╝██║  ██║███████╗██║  ██║██║ ╚████║╚██████╔╝
 ╚═════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝
          `}
        </PreName>
        <PreWrapper>
          <PreNameMobile>
            {`
 GALANG
          `}
          </PreNameMobile>
        </PreWrapper>
        <div>Welcome to my terminal portfolio. (Cloud Engineer Edition)</div>
        <Seperator>----</Seperator>
        <div>
          For a list of available commands, type `<Cmd>help</Cmd>`.
        </div>
      </div>
      <div className="illu-section">
        <PreImg>
  <PreImg>
  {`
                .-"""-.
               '       \\

              |,.  ,-.  |
              |()L( ()| |
              |,'  \`".| |
              |.___.',| \`
             .j \`--"' \`  \`.
            / '        '   \\
           / /          \`   \`.
          / /            \`    .
         / /              l   |
        . ,               |   |
        ,"\`.             .|   |
     _.'   \`\`.          | \`..-'l

    |       \`.\`,        |      \`.
    |         \`.    __.j         )

    |__        |--""___|      ,-'
       \`"--...,+""""   \`._,.-' 
  `}
</PreImg>

</PreImg>
      </div>
    </HeroContainer>
  );
};
export default Welcome;