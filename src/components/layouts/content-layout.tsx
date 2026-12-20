type ContentLayoutProps = {
  children: React.ReactNode;
};

export const ContentLayout = ({ children }: ContentLayoutProps) => {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-8 lg:px-12 lg:py-10">
      {children}
    </div>
  );
};
