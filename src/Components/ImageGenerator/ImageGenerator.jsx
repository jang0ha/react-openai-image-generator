import { useRef, useState } from "react";
import "./ImageGenerator.css";
import default_image from "../../assets/default_image.png";

const ImageGenerator = () => {
  const [img_url, setImg_url] = useState("/");
  const [status, setStatus] = useState("");
  const [lastPrompt, setLastPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef(null);

  const generateImage = async () => {
    //const PROMPT = inputRef.current?.value ?? "";
    // if (PROMPT.trim() === "") return;

    // const response = await fetch(
    //   "https://api.openai.com/v1/images/generations",
    //   {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
    //       "User-Agent": "Chrome",
    //     },
    //     body: JSON.stringify({
    //       //model: "gpt-image-1.5",
    //       prompt: PROMPT,
    //       n: 1,
    //       size: "1024x1024",
    //     }),
    //   },
    // );
    // console.log(response);

    // let data = await response.json();
    // console.log(data);
    const PROMPT = inputRef.current?.value ?? "";
    if (PROMPT.trim() === "") return;

    setLastPrompt(PROMPT);
    setStatus("Generating image (mock)...");
    setIsLoading(true);

    // 로컬에서 모의 응답을 반환하기 위해 딜레이를 둡니다.
    // 실제 OpenAI 호출없이 프론트에서 바로 테스트할 수 있습니다.
    await new Promise((resolve) => setTimeout(resolve, 800));

    // 프롬프트를 텍스트로 래핑한 플레이스홀더 이미지를 사용합니다.
    const safeText = encodeURIComponent(PROMPT.slice(0, 40) || "AI");
    const mockUrl = `https://placehold.co/1024x1024/eeeeee/333333?text=${safeText}`;

    setImg_url(mockUrl);
    setStatus("Mock image generated (no OpenAI call)");
    setIsLoading(false);
  };

  return (
    <>
      <header>
        <h1>
          Ai Image <span>Generator</span>
        </h1>
      </header>
      <main className="ai-image-generator">
        <div className="img-loading">
          <div className="image">
            <img
              src={img_url === "/" ? default_image : img_url}
              alt=""
              srcset=""
            />
          </div>
        </div>

        <div className="search-box">
          <input
            type="text"
            name="prompt"
            id=""
            ref={inputRef}
            className="search-input"
            placeholder="Describe What you want to see"
          />

          <button
            type="button"
            className="search-btn"
            onClick={generateImage}
            disabled={isLoading}
          >
            {isLoading ? "Generating…" : "Generate"}
          </button>
        </div>

        <div className="status-box">
          {lastPrompt && (
            <p>
              <strong>Prompt:</strong> {lastPrompt}
            </p>
          )}
          {status && (
            <p>
              <strong>Status:</strong> {status}
            </p>
          )}
        </div>
      </main>
    </>
  );
};

export default ImageGenerator;
