import ReactLoading from "react-loading"

export const Loader = () => (
  <div className="flex justify-center items-center py-12">
    <ReactLoading type="spin" color="#3b82f6" height={50} width={50} />
  </div>
)
