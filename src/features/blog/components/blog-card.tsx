import { Badge } from "@nayhoo/ui/badge";
import { Box } from "@nayhoo/ui/box";
import { Card } from "@nayhoo/ui/card";
import { Heading } from "@nayhoo/ui/heading";
import { Text } from "@nayhoo/ui/text";
import { theme } from "@nayhoo/ui/theme";
import { BlogPost } from "../utils";

export type BlogCardProps = {
  blogPost: BlogPost;
};

export const BlogCard = ({ blogPost }: BlogCardProps) => {
  return (
    <Card asChild>
      <a href={`/blog/${blogPost.slug}`}>
        <Heading as="h4">{blogPost.metadata.title}</Heading>
        <Box
          display="flex"
          gap="2"
          style={{ marginTop: theme.space[2] }}
          wrap="wrap"
        >
          {blogPost.metadata.tags?.split(",").map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </Box>

        <Text style={{ marginTop: theme.space[4] }}>
          {blogPost.metadata.summary}
        </Text>

        <Box style={{ marginTop: theme.space[4] }}>
          <Text size="1" color="subtle">
            {blogPost.metadata.publishedAt} • {blogPost.readingTime}
          </Text>
        </Box>
      </a>
    </Card>
  );
};
