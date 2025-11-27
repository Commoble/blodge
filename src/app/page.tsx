import Image from "next/image";
import posts from '@/data/posts';
import PostStub from "@/components/postStub";

export default function Home() {
	return (
		<div >
			<main>
				{posts.map(data => <PostStub
					postData={data}
					key={`${data.date}/${data.slug}`}
				/>)}
			</main>
		</div>
	);
}
