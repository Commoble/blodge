import PostData from '@/types/postData';
import Link from 'next/link';

export default function PostStub({postData}:{postData:PostData}) {
	return <div className='mt-5 mb-10'>
		<h3><Link href={`/posts/${postData.date}/${postData.slug}`} className='text-lg font-bold'>{postData.title}</Link></h3>
		<p className='text-xs italic'>{new Date(postData.date).toDateString()}</p>
		<p>{postData.description}</p>
		<p>
			{postData.tags.map(tag => <span
				key={tag}
				className='tagbutton text-xs font-bold font-mono border-1 p-1 m-1 rounded-sm background'
				>
				{tag}
			</span>)}
		</p>
	</div>;
}