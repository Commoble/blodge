import PostData from '@/types/postData';

export default function PostStub({postData}:{postData:PostData}) {
	return <div className='mt-5 mb-10'>
		<h2><a href={`/posts/${postData.date}/${postData.slug}`} className='font-bold'>{postData.title}</a></h2>
		<p className='text-xs italic'>{new Date(postData.date).toDateString()}</p>
		<p>{postData.description}</p>
		<div>
			{postData.tags.map(tag => <span
				key={tag}
				className='tagbutton text-xs font-bold font-mono border-1 p-1 m-1 rounded-sm'
				>
				{tag}
			</span>)}
		</div>
	</div>;
}