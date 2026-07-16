// Body content - paste your HTML below between the backticks
document.body.classList.add('bg-brand-page-background', 'text-brand-background-text', 'min-h-screen');
document.body.innerHTML = `

  <!-- Navbar -->
  <nav class="bg-brand-card-background shadow-sm sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
      <h1 class="text-xl font-bold text-brand">Brand</h1>
      <div class="hidden md:flex items-center gap-6">
        <a href="#features" class="text-sm hover:text-brand-600 transition">Features</a>
        <a href="#testimonials" class="text-sm hover:text-brand-600 transition">Testimonials</a>
        <a href="#pricing" class="text-sm hover:text-brand-600 transition">Pricing</a>
        <button class="bg-brand text-brand-primary-text px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-primary-hover transition">Get Started</button>
      </div>
    </div>
  </nav>

  <!-- Hero -->
  <section class="max-w-7xl mx-auto px-4 py-20 text-center">
    <span class="inline-block bg-brand-100 text-brand-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">New Release</span>
    <h1 class="text-4xl md:text-6xl font-bold leading-tight mb-6">Build Something <span class="text-brand">Amazing</span> Today</h1>
    <p class="text-lg text-gray-500 max-w-2xl mx-auto mb-8">A complete toolkit to help you launch, grow, and scale your business. Everything you need in one place.</p>
    <div class="flex justify-center gap-4">
      <button class="bg-brand text-brand-primary-text px-6 py-3 rounded-lg font-medium hover:bg-brand-primary-hover transition shadow-lg shadow-brand-200">Start Free Trial</button>
      <button class="border-2 border-brand text-brand px-6 py-3 rounded-lg font-medium hover:bg-brand-50 transition">Watch Demo</button>
    </div>
  </section>

  <!-- Features -->
  <section id="features" class="bg-brand-card-background py-16">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-3">Why Choose Us</h2>
        <p class="text-gray-500">Powerful features to help you succeed</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="text-center p-6 rounded-xl hover:shadow-lg transition">
          <div class="w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-7 h-7 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Lightning Fast</h3>
          <p class="text-sm text-gray-500">Optimized for speed so your team can work without delays.</p>
        </div>
        <div class="text-center p-6 rounded-xl hover:shadow-lg transition">
          <div class="w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-7 h-7 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Secure by Default</h3>
          <p class="text-sm text-gray-500">Enterprise-grade security to keep your data safe always.</p>
        </div>
        <div class="text-center p-6 rounded-xl hover:shadow-lg transition">
          <div class="w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-7 h-7 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Smart Analytics</h3>
          <p class="text-sm text-gray-500">Real-time insights to make better business decisions.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section id="testimonials" class="py-16">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-3">Loved by Teams</h2>
        <p class="text-gray-500">See what our customers have to say</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-brand-card-background p-6 rounded-xl shadow-sm border border-brand-100">
          <div class="flex items-center gap-1 mb-3">
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
          </div>
          <p class="text-sm text-gray-600 mb-4">"This tool completely changed how we manage our workflow. Highly recommend it to any growing team."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-brand-200 rounded-full flex items-center justify-center text-brand-700 font-bold text-sm">JD</div>
            <div>
              <p class="text-sm font-semibold">John Doe</p>
              <p class="text-xs text-gray-400">CEO, Startup Inc</p>
            </div>
          </div>
        </div>
        <div class="bg-brand-card-background p-6 rounded-xl shadow-sm border border-brand-100">
          <div class="flex items-center gap-1 mb-3">
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
          </div>
          <p class="text-sm text-gray-600 mb-4">"Simple, clean, and effective. We saw results within the first week of using it."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-brand-200 rounded-full flex items-center justify-center text-brand-700 font-bold text-sm">SK</div>
            <div>
              <p class="text-sm font-semibold">Sarah Khan</p>
              <p class="text-xs text-gray-400">Marketing Lead, Agency Co</p>
            </div>
          </div>
        </div>
        <div class="bg-brand-card-background p-6 rounded-xl shadow-sm border border-brand-100">
          <div class="flex items-center gap-1 mb-3">
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
          </div>
          <p class="text-sm text-gray-600 mb-4">"The best investment we made this year. Our productivity went up by 40%."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-brand-200 rounded-full flex items-center justify-center text-brand-700 font-bold text-sm">MR</div>
            <div>
              <p class="text-sm font-semibold">Mike Rahman</p>
              <p class="text-xs text-gray-400">CTO, Tech Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing -->
  <section id="pricing" class="bg-brand-card-background py-16">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-3">Simple Pricing</h2>
        <p class="text-gray-500">Choose the plan that fits your needs</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div class="bg-brand-page-background p-6 rounded-xl border border-brand-100">
          <h3 class="text-lg font-semibold mb-1">Starter</h3>
          <p class="text-sm text-gray-500 mb-4">For individuals</p>
          <p class="text-3xl font-bold mb-4">$9<span class="text-sm font-normal text-gray-400">/mo</span></p>
          <ul class="text-sm text-gray-600 space-y-2 mb-6">
            <li>5 Projects</li>
            <li>Basic Analytics</li>
            <li>Email Support</li>
          </ul>
          <button class="w-full border-2 border-brand text-brand py-2 rounded-lg font-medium hover:bg-brand-50 transition">Choose Plan</button>
        </div>
        <div class="bg-brand text-brand-primary-text p-6 rounded-xl shadow-lg shadow-brand-200 relative">
          <span class="absolute -top-3 right-4 bg-yellow-400 text-xs font-bold px-2 py-0.5 rounded-full text-black">Popular</span>
          <h3 class="text-lg font-semibold mb-1">Professional</h3>
          <p class="text-sm opacity-80 mb-4">For small teams</p>
          <p class="text-3xl font-bold mb-4">$29<span class="text-sm font-normal opacity-80">/mo</span></p>
          <ul class="text-sm space-y-2 mb-6 opacity-90">
            <li>Unlimited Projects</li>
            <li>Advanced Analytics</li>
            <li>Priority Support</li>
          </ul>
          <button class="w-full bg-white text-brand py-2 rounded-lg font-medium hover:bg-brand-50 transition">Choose Plan</button>
        </div>
        <div class="bg-brand-page-background p-6 rounded-xl border border-brand-100">
          <h3 class="text-lg font-semibold mb-1">Enterprise</h3>
          <p class="text-sm text-gray-500 mb-4">For large orgs</p>
          <p class="text-3xl font-bold mb-4">$99<span class="text-sm font-normal text-gray-400">/mo</span></p>
          <ul class="text-sm text-gray-600 space-y-2 mb-6">
            <li>Everything in Pro</li>
            <li>Dedicated Manager</li>
            <li>Custom Integrations</li>
          </ul>
          <button class="w-full border-2 border-brand text-brand py-2 rounded-lg font-medium hover:bg-brand-50 transition">Choose Plan</button>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="py-16">
    <div class="max-w-4xl mx-auto px-4 text-center bg-brand rounded-2xl py-12 px-6">
      <h2 class="text-3xl font-bold text-brand-primary-text mb-3">Ready to Get Started?</h2>
      <p class="text-brand-primary-text opacity-80 mb-6">Join thousands of teams already using our platform.</p>
      <button class="bg-white text-brand px-6 py-3 rounded-lg font-medium hover:bg-brand-50 transition shadow-lg">Start Free Trial</button>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-brand-card-background border-t border-brand-100 py-10">
    <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h4 class="font-bold text-brand mb-3">Brand</h4>
        <p class="text-sm text-gray-500">Building the future of work, one feature at a time.</p>
      </div>
      <div>
        <h5 class="font-semibold mb-3">Product</h5>
        <ul class="text-sm text-gray-500 space-y-2">
          <li><a href="#" class="hover:text-brand transition">Features</a></li>
          <li><a href="#" class="hover:text-brand transition">Pricing</a></li>
          <li><a href="#" class="hover:text-brand transition">Changelog</a></li>
        </ul>
      </div>
      <div>
        <h5 class="font-semibold mb-3">Company</h5>
        <ul class="text-sm text-gray-500 space-y-2">
          <li><a href="#" class="hover:text-brand transition">About</a></li>
          <li><a href="#" class="hover:text-brand transition">Blog</a></li>
          <li><a href="#" class="hover:text-brand transition">Careers</a></li>
        </ul>
      </div>
      <div>
        <h5 class="font-semibold mb-3">Support</h5>
        <ul class="text-sm text-gray-500 space-y-2">
          <li><a href="#" class="hover:text-brand transition">Help Center</a></li>
          <li><a href="#" class="hover:text-brand transition">Contact</a></li>
          <li><a href="#" class="hover:text-brand transition">Privacy</a></li>
        </ul>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-brand-100 text-center text-sm text-gray-400">
      &copy; 2026 Brand. All rights reserved.
    </div>
  </footer>

`;
