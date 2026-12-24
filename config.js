// ============================================================
//  EDIT THIS FILE. Everything personal on the site lives here.
//  Keep the quotes "" and commas , where they are.
//  Never put passwords or secret API keys here: visitors can read it.
// ============================================================

const ME = {
  osName: "MohandOS",
  name: "Mohand Amr Mostafa",
  role: "Machine Learning Engineer",
  location: "Giza, Egypt",

  about: [
    "I build computer vision models and LLM applications in Python and PyTorch, from the data pipeline and evaluation to serving with FastAPI, Docker and CI.",
    "I have a B.Sc. in Computers and Artificial Intelligence from Cairo University, where my computer vision graduation project earned an A+. I also have experience in IT systems administration and SQL reporting.",
  ],

  skills: {
    "ML and vision": ["PyTorch", "torchvision", "YOLOv8", "scikit-learn", "ResNet", "U-Net", "Transfer learning", "Object tracking"],
    "LLMs and NLP": ["RAG", "Sentence-Transformers", "Vector search", "Prompt engineering", "Ollama", "Gemini API", "Pydantic"],
    "Engineering": ["Python", "FastAPI", "Docker", "GitHub Actions", "REST APIs", "Flask", "Streamlit", "pytest", "Git"],
    "Evaluation": ["Precision / recall / F1", "Confusion matrices", "Dice / IoU", "Hit rate and MRR"],
    "Data": ["SQL", "PostgreSQL", "MySQL", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter", "Excel"],
    "Languages": ["Arabic (native)", "English (advanced)"],
  },

  projects: [
    {
      name: "Driver Behaviour Classification",
      text: "My A+ graduation project. It uses YOLOv8 to classify 10 in-car behaviours, including drowsiness and phone use, gives real-time alerts, and is served as a REST API in Docker.",
      tags: ["PyTorch", "YOLOv8", "FastAPI", "Docker"],
      link: "https://github.com/MohandAmr/driver-behaviour-classification-yolov8",
      stat: ["57 FPS", "YOLOv8s speed on a desktop CPU, measured with pretrained weights"],   // the big number, then what it means. Use only real results.
      details: [
        "Merged several data sources, and split by driver where the driver is known, so near-identical frames don't inflate the score.",
        "Built an evaluation that reports per-class F1, a confusion matrix and the most confident mistakes.",
        "Added smoothing and alerts, so only sustained unsafe behaviour raises a warning.",
        "GitHub Actions runs the tests and checks the Docker container.",
      ],
    },
    {
      name: "RAG Document Assistant",
      text: "Answers questions about PDFs and notes, and cites its sources. It refuses off-topic questions instead of guessing. I compared 3 chunk sizes on 16 labelled questions, and the best reached an MRR@4 of 0.91 on a small sample set.",
      tags: ["Python", "Sentence-Transformers", "Gemini API", "Streamlit"],
      link: "https://github.com/MohandAmr/rag-document-assistant",
      stat: ["0.91", "MRR@4 on a small sample set (how high the right passage ranks)"],
      details: [
        "Local embeddings and vector search find the right passages, then Gemini answers and cites them.",
        "400-character chunks ranked best: MRR@4 of 0.91, against 0.84 for 800 characters.",
        "A similarity threshold refuses off-topic questions without calling the LLM.",
      ],
    },
    {
      name: "LLM Information Extraction with Phi-3",
      text: "Turns job postings into validated JSON with a model that runs locally, with no paid API. When validation fails, the errors go back to the model so it can correct itself.",
      tags: ["Python", "Phi-3", "Ollama", "Pydantic"],
      link: "https://github.com/MohandAmr/phi3-information-extraction",
      details: [
        "Pydantic validates every answer and normalises the values.",
        "A retry step sends validation errors back to the model so it can correct itself.",
        "Built an evaluation of zero-shot and few-shot prompts on hand-labelled postings, using field accuracy and skills F1.",
      ],
    },
    {
      name: "Object Detection, Tracking and Segmentation",
      text: "A video pipeline that follows each object with a stable ID and counts line crossings once per ID, plus a U-Net written from scratch for pet segmentation.",
      tags: ["PyTorch", "YOLO", "ByteTrack", "U-Net"],
      link: "https://github.com/MohandAmr/object-detection-segmentation",
      details: [
        "YOLO finds the objects and ByteTrack gives each one a stable ID.",
        "Each ID is counted only once when it crosses the line.",
        "The U-Net trains with BCE + Dice loss and is evaluated with Dice and IoU.",
      ],
    },
    {
      name: "Image Classification with Transfer Learning",
      text: "Two-stage ResNet fine-tuning on Oxford 102 Flowers with only 10 training images per class, plus a from-scratch baseline to compare against.",
      tags: ["PyTorch", "ResNet"],
      link: "https://github.com/MohandAmr/image-classification-transfer-learning",
      details: [
        "Trains a new final layer first, then fine-tunes the last two ResNet stages with a lower learning rate.",
        "Can train the same network from scratch, to measure how much transfer learning helps.",
      ],
    },
  ],

  experience: [
    {
      title: "IT Specialist and System Administrator",
      place: "Military service (completed), Egypt",
      dates: "Jan 2025 to Mar 2026",
      text: "Supported users, maintained the IT systems used in daily operations, and built SQL reports and dashboards for leadership.",
    },
    {
      title: "Data Science Trainee",
      place: "ALX Africa, hybrid, Giza",
      dates: "May 2023 to Aug 2024",
      text: "Cleaned and explored real-world datasets in Python, prepared model-ready data with statistics and SQL, and presented findings in charts and reports.",
    },
    {
      title: "Back-End Developer Intern",
      place: "ELARABY Group, Cairo",
      dates: "Sep 2023 to Oct 2023",
      text: "Trained in team back-end development: Git, REST APIs, CI/CD pipelines and cloud fundamentals.",
    },
    {
      title: "B.Sc. in Computers and Artificial Intelligence",
      place: "Cairo University, AI specialization",
      dates: "Graduated Jun 2024",
      text: "",
    },
  ],

  certificates: [
    { name: "ALX Data Science Certificate", from: "ALX Africa, Aug 2024", link: "https://intranet.alxswe.com/certificates/ShHmcY5FPG" },
    { name: "Machine Learning Specialization", from: "DeepLearning.AI and Stanford Online, Mar 2023", link: "https://coursera.org/share/b638600388d2f12bdd54a06eaef1a931" },
    { name: "IBM Data Analyst Professional Certificate", from: "IBM and Coursera, Jan 2023", link: "https://coursera.org/share/c7219954a48da7f173e86f1e0938ea4c" },
  ],

  // Leave any of these as "" to hide them.
  email: "mohandamrmostafa@gmail.com",
  photo: "https://github.com/MohandAmr.png?size=200",   // or put a picture in this folder and write its name
  github: "MohandAmr",   // only the username
  // Repositories to leave out of the GitHub window. Delete a name to show it again.
  hideRepos: ["Test", "project", "git_course", "House_Price_SL", "NLP-Assignments", "DataAnalysis", "data-structure"],
  linkedin: "https://www.linkedin.com/in/mohand-amr-75083520b/",
  kaggle: "https://www.kaggle.com/mohandamr",
  cv: "cv.pdf",          // the PDF file in this folder
  // In Spotify: Share, then "Copy link". A song, album or playlist works.
  // spotify = the small player on the desktop, playlist = the Spotify app in the dock
  spotify: "https://open.spotify.com/track/46631VBdAu3LkySeMIHJtd?si=34e9527c83f2418d",
  playlist: "https://open.spotify.com/playlist/0dVN8YejILBjL9lPJVPXkY",
};
