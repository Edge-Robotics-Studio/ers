import Giscus from "@giscus/react";

const Comments = () => {
    return (
        <section className="mt-16 pt-16 border-t border-slate-800">
            <Giscus
                id="comments"
                repo="Edge-Robotics-Studio/ers"
                repoId="R_kgDOT3Xyfw"
                category="Show and tell"
                categoryId="DIC_kwDOT3Xyf84DDgYy"
                mapping="pathname"
                term="Welcome to the discussion!"
                reactionsEnabled="1"
                emitMetadata="0"
                inputPosition="top"
                theme="https://github.com/Edge-Robotics-Studio/ers/blob/main/src/components/Comments.jsx"
                lang="en"
                loading="lazy"
            />
        </section>
    );
};

export default Comments;
