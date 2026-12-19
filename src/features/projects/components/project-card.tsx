import { Project } from "@/features/projects/types/project";
import { Badge } from "@nayhoo/ui/badge";
import { Box } from "@nayhoo/ui/box";
import { Card } from "@nayhoo/ui/card";
import { Heading } from "@nayhoo/ui/heading";
import { Text } from "@nayhoo/ui/text";
import { theme } from "@nayhoo/ui/theme";

export type ProjectCardProps = {
  project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Card asChild>
      <a href={project.sourceCodeLink}>
        <Heading as="h4">{project.title}</Heading>

        <Box
          display="flex"
          gap="2"
          style={{
            marginTop: theme.space[2],
          }}
          wrap="wrap"
        >
          {project.tags.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </Box>

        <Text style={{ marginTop: theme.space[4] }}>{project.description}</Text>
      </a>
    </Card>
  );
};
