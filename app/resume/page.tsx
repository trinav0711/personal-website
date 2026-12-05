import DisableActions from "./DisableActions";

export default function ResumePage() {
  return (
    <main className="shell page">
      <DisableActions />
      <div className="eyebrow">Curriculum vitae</div>
      <h1 className="page-title">Resume</h1>
      <div className="resume-frame" style={{ marginTop: "32px" }}>
        <iframe
          src="/Trinav_Bhattacharyya_Resume.pdf#toolbar=0&navpanes=0"
          title="Trinav Bhattacharyya resume"
        />
      </div>
    </main>
  );
}