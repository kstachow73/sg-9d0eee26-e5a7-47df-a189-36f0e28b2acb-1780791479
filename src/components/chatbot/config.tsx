
import { createClientMessage } from "react-chatbot-kit";
import BotAvatar from "./BotAvatar";
import SchedulingOptions from "./widgets/SchedulingOptions";
import ResourceLinks from "./widgets/ResourceLinks";
import CrisisResources from "./widgets/CrisisResources";
import PrivacyNotice from "./widgets/PrivacyNotice";
import HIPAADisclaimer from "./widgets/HIPAADisclaimer";
import CommonFAQs from "./widgets/CommonFAQs";
import QuickReplyOptions from "./widgets/QuickReplyOptions";
import InsuranceVerification from "./widgets/InsuranceVerification";
import ContactForm from "./widgets/ContactForm";

// Define components separately to ensure clean parsing
const BotAvatarComponent = (props: any) => <BotAvatar {...props} />;
const SchedulingOptionsWidget = (props: any) => <SchedulingOptions {...props} />;
const ResourceLinksWidget = (props: any) => <ResourceLinks {...props} />;
const CrisisResourcesWidget = (props: any) => <CrisisResources {...props} />;
const PrivacyNoticeWidget = (props: any) => <PrivacyNotice {...props} />;
const HIPAADisclaimerWidget = (props: any) => <HIPAADisclaimer {...props} />;
const CommonFAQsWidget = (props: any) => <CommonFAQs {...props} />;
const QuickReplyOptionsWidget = (props: any) => <QuickReplyOptions {...props} />;
const InsuranceVerificationWidget = (props: any) => <InsuranceVerification {...props} />;
const ContactFormWidget = (props: any) => <ContactForm {...props} />;

const config = {
  initialMessages: [
    createClientMessage(
      "Welcome to A Healthier You Counseling Center's virtual assistant. I can help with general information about our services, scheduling, and resources. How may I assist you today?",
      {
        widget: "quickReplyOptions",
        payload: {
          options: [
            { text: "Schedule an appointment", value: "schedule" },
            { text: "Learn about services", value: "services" },
            { text: "Insurance questions", value: "insurance" },
            { text: "Office location", value: "location" }
          ]
        }
      }
    ),
    createClientMessage(
      "Please note: This is an automated assistant and not a substitute for professional mental health care. For emergencies, please call 988 or 911.",
      {
        widget: "hipaaDisclaimer",
      }
    ),
  ],
  botName: "Kevin's Assistant",
  customComponents: {
    botAvatar: BotAvatarComponent,
  },
  customStyles: {
    botMessageBox: {
      backgroundColor: "#de6a26",
    },
    chatButton: {
      backgroundColor: "#de6a26",
    },
  },
  widgets: [
    {
      widgetName: "schedulingOptions",
      widgetFunc: SchedulingOptionsWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "resourceLinks",
      widgetFunc: ResourceLinksWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "crisisResources",
      widgetFunc: CrisisResourcesWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "privacyNotice",
      widgetFunc: PrivacyNoticeWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "hipaaDisclaimer",
      widgetFunc: HIPAADisclaimerWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "commonFAQs",
      widgetFunc: CommonFAQsWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "quickReplyOptions",
      widgetFunc: QuickReplyOptionsWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "insuranceVerification",
      widgetFunc: InsuranceVerificationWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
    {
      widgetName: "contactForm",
      widgetFunc: ContactFormWidget,
      mapStateToProps: ["messages"],
      props: {},
    },
  ],
  state: {
    userInfo: {
      contactMethod: "",
      name: "",
      email: "",
      phone: "",
      insuranceProvider: "",
      appointmentType: "",
      concernLevel: "",
      concernDuration: ""
    },
    faqs: [
      {
        question: "What insurances do you accept?",
        answer: "We accept most major insurance plans including Blue Cross Blue Shield, Blue Care Network, Aetna, Cigna, United Healthcare, Medicare, and more. We also offer self-pay options."
      },
      {
        question: "What services do you offer?",
        answer: "We specialize in therapy for depression, anxiety, trauma, family issues, and other mental health concerns. We offer both in-person and telehealth sessions."
      },
      {
        question: "How do I schedule an appointment?",
        answer: "You can schedule through our online portal, by calling (866) 227-2708, or by emailing help@ahycc.com."
      },
      {
        question: "Where are you located?",
        answer: "Our office is at 10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439."
      },
      {
        question: "Do you offer telehealth?",
        answer: "Yes, we offer secure, HIPAA-compliant telehealth sessions for your convenience."
      },
      {
        question: "What are your hours?",
        answer: "Monday-Friday: 9:00 AM - 5:00 PM, Saturday: By appointment, Sunday: Closed"
      },
      {
        question: "What should I expect at my first appointment?",
        answer: "Your first session will involve discussing your concerns, goals, and background to develop a personalized treatment plan."
      },
      {
        question: "Do you provide letters for gender-affirming care?",
        answer: "Yes, we provide comprehensive evaluations and support letters for gender-affirming procedures following WPATH Standards of Care."
      },
      {
        question: "What is your cancellation policy?",
        answer: "We require 24 hours notice for cancellations to avoid a late cancellation fee."
      }
    ],
    insuranceProviders: [
      "Blue Cross Blue Shield",
      "Blue Care Network",
      "Aetna",
      "Cigna",
      "United Healthcare",
      "Medicare",
      "Meridian",
      "Optum",
      "Beacon Health Options",
      "McLaren Health Plan"
    ],
    appointmentTypes: [
      { id: "individual", name: "Individual Therapy", description: "One-on-one sessions focused on your personal goals" },
      { id: "telehealth", name: "Telehealth Session", description: "Virtual therapy from the comfort of your home" },
      { id: "transgender", name: "Gender-Affirming Care", description: "Supportive therapy for gender identity exploration" },
      { id: "depression", name: "Depression & Anxiety", description: "Specialized treatment for mood and anxiety disorders" },
      { id: "consultation", name: "Initial Consultation", description: "First-time meeting to discuss your needs" }
    ],
    concernLevels: [
      { id: "mild", name: "Mild", description: "Noticeable but manageable" },
      { id: "moderate", name: "Moderate", description: "Affecting daily life somewhat" },
      { id: "severe", name: "Significant", description: "Substantially impacting daily functioning" }
    ],
    concernDurations: [
      { id: "recent", name: "Recent", description: "Less than 1 month" },
      { id: "short", name: "Short-term", description: "1-3 months" },
      { id: "medium", name: "Medium-term", description: "3-12 months" },
      { id: "long", name: "Long-term", description: "More than 1 year" }
    ]
  },
};

export default config;
