import { useForm } from "react-hook-form";
import { FaArrowUp } from "react-icons/fa";
import { Button } from "../ui/button";
import { type KeyboardEvent } from "react";

export interface ChatFormData {
  prompt: string;
}

interface Props {
  onSubmit: (data: ChatFormData) => void;
}
const ChatInput = ({ onSubmit }: Props) => {
  const { register, handleSubmit, reset, formState } = useForm<ChatFormData>();

  const handleFormSubmit = handleSubmit((data) => {
    reset({ prompt: "" });
    onSubmit(data);
  });

  const handleKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleFormSubmit();
    }
  };

  return (
    <form
      // eslint-disable-next-line react-hooks/refs
      onSubmit={handleFormSubmit}
      onKeyDown={handleKeyDown}
      className="flex flex-col gap-2 items-end border-2 p-4 rounded-3xl"
    >
      <textarea
        {...register("prompt", {
          required: true,
          validate: (data) => data.trim().length > 0,
        })}
        className="w-full border-0 focus:outline-0 resize-none"
        placeholder="Ask anything"
        maxLength={1000}
        autoFocus
      />
      <Button disabled={!formState.isValid} className="rounded-full size-9">
        <FaArrowUp />
      </Button>
    </form>
  );
};

export default ChatInput;
