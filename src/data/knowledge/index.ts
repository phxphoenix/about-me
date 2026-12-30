import { z } from "zod";
import {
  KnowledgeTopicSchema,
  type KnowledgeTopic,
} from "@/contracts/knowledge";
import { itSecurityTopic } from "./it-security";
import { pythonTopic } from "./python";
import { sqlTopic } from "./sql";
import { terminalTopic } from "./terminal";

export const KnowledgeCollectionSchema = z.array(KnowledgeTopicSchema).min(1);

export const knowledgeTopics: readonly KnowledgeTopic[] =
  KnowledgeCollectionSchema.parse([
    pythonTopic,
    terminalTopic,
    sqlTopic,
    itSecurityTopic,
  ]);

export { pythonTopic, terminalTopic, sqlTopic, itSecurityTopic };
