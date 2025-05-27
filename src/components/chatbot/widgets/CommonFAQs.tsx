
import React from "react";
import { Button } from "@/components/ui/button";

interface CommonFAQsProps {
  setState: Function;
  actionProvider: any;
  state: any;
}

const CommonFAQs: React.FC<CommonFAQsProps> = ({ setState, actionProvider, state }) => {
  const handleFAQClick = (question: string) => {
    // Add the user's question to the message list
    setState((prev: any) => ({
      ...prev,
      messages: [
        ...prev.messages,
        {
          type: "user",
          message: question,
        },
      ],
    }));

    // Determine which handler to call based on the question
    if (question.includes("insurance")) {
      actionProvider.handleInsurance();
    } else if (question.includes("services")) {
      actionProvider.handleServices();
    } else if (question.includes("schedule")) {
      actionProvider.handleScheduling();
    } else if (question.includes("located")) {
      actionProvider.handleLocation();
    } else if (question.includes("telehealth")) {
      actionProvider.handleTelehealth();
    } else if (question.includes("hours")) {
      actionProvider.handleLocation();
    } else if (question.includes("first appointment")) {
      actionProvider.handleAboutTherapist();
    }
  };

  return (
    <div className="common-faqs-widget">
      <div className="flex flex-col gap-2 mt-2 mb-4">
        {state.faqs.slice(0, 4).map((faq: any, index: number) => (
          <Button
            key={index}
            variant="outline"
            className="text-left justify-start h-auto py-2 border-sage-200 hover:bg-sage-50 hover:text-sage-700"
            onClick={() => handleFAQClick(faq.question)}
          >
            {faq.question}
          </Button>
        ))}
        <Button
          variant="link"
          className="text-sage-600 hover:text-sage-700 text-sm mt-1"
          onClick={() => {
            actionProvider.createChatBotMessage(
              "Here are some more frequently asked questions:",
              {
                widget: "moreFAQs",
              }
            );
          }}
        >
          See more FAQs
        </Button>
      </div>
    </div>
  );
};

export default CommonFAQs;
