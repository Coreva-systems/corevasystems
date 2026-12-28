import Cat from "@/components/site/Cat";

const style = {
  width: "50%",
  maxWidth: "210px",
  height: "auto",
  display: "block",
};

export default function Cats() {
  return (
    <>
      <Cat kind="siamese" style={style} />
      <Cat kind="gray" style={style} />
    </>
  );
}
