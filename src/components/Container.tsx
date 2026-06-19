import React from "react";

type Props = {
  children: React.ReactNode;
};
const Container = ({ children }: Props) => {
  return <div className="p-10 bg-white rounded-2xl flex flex-col gap-8 ">{children}</div>;
};

export default Container;
