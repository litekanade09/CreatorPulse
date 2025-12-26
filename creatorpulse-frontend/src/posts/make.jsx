import { useState } from 'react'

const Make = () => {
  const [formData, setFormData] = useState({
    title: '',
    platform: '',
    contentType: '',
    scheduledDate: '',
    scheduledTime: '',
    content: '',
    thumbnail: null
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({
        ...prev,
        thumbnail: file
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Post Data:', formData)
    // Add your post submission logic here
  }

  return (
    <div className="w-full bg-[#FCFFD9] border-2 border-black rounded-3xl p-8 shadow-md">
      <h1 className="font-bold text-4xl text-black tracking-tight mb-6">
        Make a Post
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <div className="md:col-span-2">
            <label className="block text-lg font-semibold text-black mb-2">
              Post Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter your post title..."
              className="w-full px-4 py-3 rounded-xl border-2 border-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Platform */}
          <div>
            <label className="block text-lg font-semibold text-black mb-2">
              Platform
            </label>
            <select
              name="platform"
              value={formData.platform}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border-2 border-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Platform</option>
              <option value="instagram">Instagram</option>
              <option value="facebook">Facebook</option>
              <option value="twitter">Twitter/X</option>
              <option value="linkedin">LinkedIn</option>
              <option value="youtube">YouTube</option>
              <option value="tiktok">TikTok</option>
            </select>
          </div>

          {/* Content Type */}
          <div>
            <label className="block text-lg font-semibold text-black mb-2">
              Content Type
            </label>
            <select
              name="contentType"
              value={formData.contentType}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border-2 border-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Type</option>
              <option value="image">Image</option>
              <option value="video">Video</option>
              <option value="carousel">Carousel</option>
              <option value="reel">Reel/Short</option>
              <option value="text">Text Only</option>
            </select>
          </div>

          {/* Scheduled Date */}
          <div>
            <label className="block text-lg font-semibold text-black mb-2">
              Scheduled Date
            </label>
            <input
              type="date"
              name="scheduledDate"
              value={formData.scheduledDate}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border-2 border-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Scheduled Time */}
          <div>
            <label className="block text-lg font-semibold text-black mb-2">
              Scheduled Time
            </label>
            <input
              type="time"
              name="scheduledTime"
              value={formData.scheduledTime}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border-2 border-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Thumbnail Upload */}
          <div className="md:col-span-2">
            <label className="block text-lg font-semibold text-black mb-2">
              Thumbnail/Media
            </label>
            <div className="flex items-center gap-4">
              <label className="flex items-center justify-center w-40 h-12 px-4 bg-[#FFD99F] hover:bg-[#FFC870] border-2 border-black rounded-xl cursor-pointer transition-colors">
                <span className="font-semibold text-black">Choose File</span>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*,video/*"
                  className="hidden"
                />
              </label>
              {formData.thumbnail && (
                <span className="text-sm text-black font-medium">
                  {formData.thumbnail.name}
                </span>
              )}
            </div>
          </div>

          {/* Post Content */}
          <div className="md:col-span-2">
            <label className="block text-lg font-semibold text-black mb-2">
              Post Content
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              placeholder="Write your post content here..."
              rows="6"
              className="w-full px-4 py-3 rounded-xl border-2 border-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              required
            />
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="px-8 py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-colors"
          >
            Schedule Post
          </button>
          <button
            type="button"
            onClick={() => setFormData({
              title: '',
              platform: '',
              contentType: '',
              scheduledDate: '',
              scheduledTime: '',
              content: '',
              thumbnail: null
            })}
            className="px-8 py-3 bg-[#FFD99F] hover:bg-[#FFC870] border-2 border-black font-bold rounded-xl transition-colors"
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  )
}

export default Make
